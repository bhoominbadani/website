#!/usr/bin/env python3
"""
Backend API Testing for Qualiance International Website
Tests all CRUD operations for products and contact submissions
"""

import requests
import sys
import json
from datetime import datetime
from typing import Dict, List, Optional

class QualianceAPITester:
    def __init__(self, base_url="https://next-gen-site-5.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        
    def run_test(self, name: str, method: str, endpoint: str, expected_status: int, 
                 data: Optional[Dict] = None, headers: Optional[Dict] = None) -> tuple:
        """Run a single API test"""
        url = f"{self.base_url}{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}
            
        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   {method} {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=30)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=30)
            else:
                raise ValueError(f"Unsupported method: {method}")

            print(f"   Status: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ PASSED - Expected {expected_status}, got {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, response.text
            else:
                self.failed_tests.append({
                    'test': name,
                    'expected_status': expected_status,
                    'actual_status': response.status_code,
                    'response': response.text[:500]
                })
                print(f"❌ FAILED - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
                return False, {}

        except requests.exceptions.RequestException as e:
            self.failed_tests.append({
                'test': name,
                'error': str(e),
                'endpoint': url
            })
            print(f"❌ FAILED - Network Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self) -> bool:
        """Test API root endpoint"""
        success, response = self.run_test("API Root", "GET", "/", 200)
        if success and isinstance(response, dict):
            print(f"   Message: {response.get('message', 'No message')}")
        return success

    def test_get_products(self) -> List[Dict]:
        """Test getting all products (triggers seeding)"""
        success, products = self.run_test("Get Products", "GET", "/products", 200)
        if success and isinstance(products, list):
            print(f"   Found {len(products)} products")
            for i, p in enumerate(products[:3]):  # Show first 3
                print(f"   - {p.get('name', 'Unnamed')} ({p.get('category', 'No category')})")
            return products
        return []

    def test_create_product(self) -> Optional[str]:
        """Test creating a new product"""
        test_product = {
            "category": "Technical Outerwear",
            "subcategory": "Test Shell",
            "name": f"Test Product {datetime.now().strftime('%H%M%S')}",
            "description": "This is a test product created by the automated test suite.",
            "image_url": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
            "specs": {
                "Material": "Test Fabric",
                "Waterproof": "20K mm"
            },
            "tags": ["Test", "Automated"],
            "complexity": "Medium",
            "order": 999
        }
        
        success, response = self.run_test("Create Product", "POST", "/products", 200, test_product)
        if success and isinstance(response, dict):
            product_id = response.get('id')
            print(f"   Created product ID: {product_id}")
            return product_id
        return None

    def test_get_single_product(self, product_id: str) -> bool:
        """Test getting a single product by ID"""
        success, product = self.run_test(f"Get Product {product_id}", "GET", f"/products/{product_id}", 200)
        if success and isinstance(product, dict):
            print(f"   Retrieved: {product.get('name', 'Unnamed')}")
            return True
        return False

    def test_update_product(self, product_id: str) -> bool:
        """Test updating a product"""
        update_data = {
            "category": "Technical Outerwear",
            "subcategory": "Updated Shell",
            "name": f"Updated Test Product {datetime.now().strftime('%H%M%S')}",
            "description": "This product has been updated by the test suite.",
            "image_url": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
            "specs": {
                "Material": "Updated Fabric",
                "Waterproof": "25K mm"
            },
            "tags": ["Updated", "Test"],
            "complexity": "High",
            "order": 998
        }
        
        success, response = self.run_test(f"Update Product {product_id}", "PUT", f"/products/{product_id}", 200, update_data)
        if success and isinstance(response, dict):
            print(f"   Updated: {response.get('name', 'Unnamed')}")
        return success

    def test_delete_product(self, product_id: str) -> bool:
        """Test deleting a product"""
        success, response = self.run_test(f"Delete Product {product_id}", "DELETE", f"/products/{product_id}", 200)
        if success:
            print(f"   Product deleted successfully")
        return success

    def test_create_contact(self) -> Optional[str]:
        """Test creating a contact submission"""
        test_contact = {
            "type": "tech_pack",
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "company": "Test Company Ltd",
            "message": "This is an automated test contact submission."
        }
        
        success, response = self.run_test("Create Contact", "POST", "/contact", 200, test_contact)
        if success and isinstance(response, dict):
            contact_id = response.get('id')
            print(f"   Created contact ID: {contact_id}")
            return contact_id
        return None

    def test_get_contacts(self) -> List[Dict]:
        """Test getting all contact submissions"""
        success, contacts = self.run_test("Get Contacts", "GET", "/contact", 200)
        if success and isinstance(contacts, list):
            print(f"   Found {len(contacts)} contact submissions")
            return contacts
        return []

    def test_get_categories(self) -> bool:
        """Test getting product categories"""
        success, categories = self.run_test("Get Categories", "GET", "/categories", 200)
        if success and isinstance(categories, list):
            print(f"   Found {len(categories)} categories")
            for cat in categories:
                print(f"   - {cat.get('name', 'Unknown')}: {cat.get('count', 0)} products")
            return True
        return False

    def test_404_endpoints(self) -> bool:
        """Test non-existent endpoints return 404"""
        success, _ = self.run_test("Non-existent Product", "GET", "/products/non-existent-id", 404)
        return success

def main():
    """Main test execution"""
    print("=" * 60)
    print("🧪 QUALIANCE INTERNATIONAL API TESTING")
    print("=" * 60)
    
    tester = QualianceAPITester()
    
    # Test sequence
    print("\n📍 BASIC CONNECTIVITY TESTS")
    tester.test_root_endpoint()
    
    print("\n📍 PRODUCT CRUD OPERATIONS")
    # Get products (triggers seeding)
    products = tester.test_get_products()
    
    # Test categories
    tester.test_get_categories()
    
    # Create, read, update, delete cycle
    product_id = tester.test_create_product()
    if product_id:
        tester.test_get_single_product(product_id)
        tester.test_update_product(product_id)
        tester.test_delete_product(product_id)
    
    print("\n📍 CONTACT SUBMISSION OPERATIONS")
    contact_id = tester.test_create_contact()
    tester.test_get_contacts()
    
    print("\n📍 ERROR HANDLING TESTS")
    tester.test_404_endpoints()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Passed: {tester.tests_passed}")
    print(f"Failed: {len(tester.failed_tests)}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run*100):.1f}%")
    
    if tester.failed_tests:
        print("\n❌ FAILED TESTS:")
        for fail in tester.failed_tests:
            print(f"   - {fail.get('test', 'Unknown')}")
            if 'error' in fail:
                print(f"     Error: {fail['error']}")
            if 'actual_status' in fail:
                print(f"     Status: {fail['actual_status']} (expected {fail['expected_status']})")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())