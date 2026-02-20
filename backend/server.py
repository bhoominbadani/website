from fastapi import FastAPI, APIRouter, UploadFile, File, Form, HTTPException
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import aiofiles
import shutil

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

app.mount("/api/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

# --- Models ---
class HeroProduct(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: str = "Technical Outerwear"
    subcategory: str = "Technical Shell"
    name: str
    description: str
    image_url: str = ""
    specs: dict = {}
    tags: List[str] = []
    complexity: str = "High"
    order: int = 0
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class HeroProductCreate(BaseModel):
    category: str = "Technical Outerwear"
    subcategory: str = "Technical Shell"
    name: str
    description: str
    image_url: str = ""
    specs: dict = {}
    tags: List[str] = []
    complexity: str = "High"
    order: int = 0

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: str
    name: str
    email: str
    company: str = ""
    message: str = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ContactSubmissionCreate(BaseModel):
    type: str
    name: str
    email: str
    company: str = ""
    message: str = ""

# --- Seed Data ---
SEED_PRODUCTS = [
    {
        "id": str(uuid.uuid4()),
        "category": "Technical Outerwear",
        "subcategory": "Technical Shell",
        "name": "3-Layer Waterproof Hardshell with Welded Seams",
        "description": "A fully sealed weather-protection system where no needle hole is left exposed. Every seam is heat-welded with PU tape using our proprietary DryBond\u2122 process. Waterproof zippers are thermally bonded \u2014 not sewn \u2014 to eliminate water ingress. The 3-layer laminate membrane breathes while blocking wind and rain at 20,000mm water column.",
        "image_url": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "Shell Fabric": "3L Nylon Ripstop w/ PU Membrane, 20K/15K WP/MVP",
            "Seam Technology": "Fully taped seams \u2013 22mm PU seam tape, hot-air welded at 420\u00b0C",
            "Zippers": "YKK AquaGuard\u00ae waterproof coil \u2013 thermally laminated, no stitch holes",
            "Hood System": "3-point adjustable, helmet-compatible, wired brim, roll-away design",
            "Interior": "Brushed tricot chin guard, mesh-lined body, bonded internal pocket",
            "Finish": "C6 DWR coating, laser-cut ventilation, reflective logo placement"
        },
        "tags": ["Fully Welded Seams", "DryBond\u2122 Process", "3-Layer Laminate", "AquaGuard\u00ae Zips", "20K Waterproof", "Helmet-Compatible Hood"],
        "complexity": "Very High",
        "order": 1,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "category": "Technical Outerwear",
        "subcategory": "Insulated Tactical",
        "name": "One-Piece Tactical Combat Coverall",
        "description": "Engineered for extreme operational environments, this single-piece coverall integrates reinforced knee and elbow articulation with strategic ventilation zones. The full-body design eliminates gap exposure between layers while maintaining unrestricted movement across all combat positions.",
        "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "Shell Fabric": "500D Cordura\u00ae Nylon w/ DWR finish",
            "Reinforcement": "1000D Cordura\u00ae at knees, elbows, seat",
            "Closure System": "YKK #10 Vislon\u00ae heavy-duty front zip",
            "Ventilation": "Laser-cut underarm vents with mesh backing",
            "Pockets": "12-pocket system with MOLLE-compatible cargo",
            "Articulation": "Pre-curved knees with foam insert channels"
        },
        "tags": ["Cordura\u00ae Shell", "MOLLE Compatible", "Articulated Knees", "12-Pocket System", "Military Spec"],
        "complexity": "Highest",
        "order": 2,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "category": "Activewear & Performance",
        "subcategory": "Running Shell",
        "name": "Ultralight Packable Wind Shell",
        "description": "Weighing just 98g, this wind shell compresses into its own chest pocket. The Pertex\u00ae Quantum fabric blocks wind while allowing moisture vapor to escape. Laser-cut perforations along the back panel enhance airflow during high-output activities.",
        "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "Shell Fabric": "Pertex\u00ae Quantum ripstop, 26gsm",
            "Weight": "98g (Size M)",
            "Pack Size": "Chest pocket stowable, 10cm x 8cm",
            "Ventilation": "Laser-cut back panel perforations",
            "Seams": "Flatlock stitched, 4-thread overlock",
            "Finish": "C0 DWR, reflective trim details"
        },
        "tags": ["Pertex\u00ae Quantum", "98g Ultralight", "Packable", "Laser-Cut Venting"],
        "complexity": "Medium",
        "order": 3,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "category": "Sustainable Childrenswear",
        "subcategory": "Organic Collection",
        "name": "GOTS-Certified Organic Cotton Romper",
        "description": "Crafted from 100% GOTS-certified organic cotton jersey, this romper features nickel-free snaps and water-based prints. Every material in contact with skin has been tested to OEKO-TEX Standard 100 Class I \u2014 the strictest category for baby textiles.",
        "image_url": "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "Fabric": "100% GOTS organic cotton, 180gsm jersey",
            "Print": "Water-based GOTS-approved inks",
            "Hardware": "Nickel-free YKK snaps",
            "Certification": "OEKO-TEX Standard 100, Class I",
            "Care": "Machine wash 40\u00b0C, tumble dry low",
            "Packaging": "Recycled kraft paper, zero plastic"
        },
        "tags": ["GOTS Certified", "OEKO-TEX Class I", "Organic Cotton", "Zero Plastic Packaging"],
        "complexity": "Low",
        "order": 4,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "category": "High Fashion",
        "subcategory": "Technical Luxury",
        "name": "Bonded Wool-Membrane Technical Blazer",
        "description": "A tailored blazer that defies categorization \u2014 Italian virgin wool face bonded to a breathable PU membrane creates a garment that looks executive boardroom but performs like technical outerwear. Zero stitching visible on the exterior thanks to our bonded seam construction.",
        "image_url": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "Face Fabric": "Italian 100% virgin wool, 240gsm",
            "Membrane": "PU breathable membrane, 10K/8K WP/MVP",
            "Construction": "Full bonded seam, zero external stitching",
            "Lining": "Bemberg\u2122 cupro, anti-static",
            "Buttons": "Genuine horn, laser-engraved",
            "Finish": "Teflon\u2122 stain-resistant treatment"
        },
        "tags": ["Italian Wool", "Bonded Membrane", "Zero-Stitch Exterior", "Horn Buttons", "Teflon\u2122 Finish"],
        "complexity": "High",
        "order": 5,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
]

# --- Routes ---
@api_router.get("/")
async def root():
    return {"message": "Qualiance International API"}

# Hero Products
@api_router.get("/products", response_model=List[HeroProduct])
async def get_products():
    products = await db.hero_products.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    if not products:
        for p in SEED_PRODUCTS:
            await db.hero_products.insert_one(p.copy())
        products = await db.hero_products.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return products

@api_router.get("/products/{product_id}", response_model=HeroProduct)
async def get_product(product_id: str):
    product = await db.hero_products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@api_router.post("/products", response_model=HeroProduct)
async def create_product(product: HeroProductCreate):
    product_obj = HeroProduct(**product.model_dump())
    doc = product_obj.model_dump()
    await db.hero_products.insert_one(doc.copy())
    return product_obj

@api_router.put("/products/{product_id}", response_model=HeroProduct)
async def update_product(product_id: str, product: HeroProductCreate):
    existing = await db.hero_products.find_one({"id": product_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Product not found")
    update_data = product.model_dump()
    await db.hero_products.update_one({"id": product_id}, {"$set": update_data})
    updated = await db.hero_products.find_one({"id": product_id}, {"_id": 0})
    return updated

@api_router.delete("/products/{product_id}")
async def delete_product(product_id: str):
    result = await db.hero_products.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Product deleted"}

# Image upload
@api_router.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    ext = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    filename = f"{uuid.uuid4()}.{ext}"
    filepath = UPLOAD_DIR / filename
    async with aiofiles.open(filepath, 'wb') as f:
        content = await file.read()
        await f.write(content)
    return {"url": f"/api/uploads/{filename}"}

# Contact Submissions
@api_router.post("/contact", response_model=ContactSubmission)
async def create_contact(submission: ContactSubmissionCreate):
    sub_obj = ContactSubmission(**submission.model_dump())
    doc = sub_obj.model_dump()
    await db.contact_submissions.insert_one(doc.copy())
    return sub_obj

@api_router.get("/contact", response_model=List[ContactSubmission])
async def get_contacts():
    submissions = await db.contact_submissions.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return submissions

# Categories
@api_router.get("/categories")
async def get_categories():
    pipeline = [
        {"$group": {"_id": "$category", "count": {"$sum": 1}}},
        {"$sort": {"_id": 1}}
    ]
    results = await db.hero_products.aggregate(pipeline).to_list(20)
    return [{"name": r["_id"], "count": r["count"]} for r in results]

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
