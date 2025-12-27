import axios from 'axios';

const BASE_URL = 'http://localhost:5000';
let authToken = '';
let bookId = '';

// Color codes for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[36m',
    bold: '\x1b[1m'
};

const log = {
    success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
    error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
    info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
    section: (msg) => console.log(`\n${colors.bold}${colors.yellow}${msg}${colors.reset}\n`)
};

// Test counter
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

async function runTest(testName, testFn) {
    totalTests++;
    try {
        await testFn();
        passedTests++;
        log.success(testName);
        return true;
    } catch (error) {
        failedTests++;
        log.error(`${testName}: ${error.message}`);
        return false;
    }
}

// Helper function to assert
function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

// Test 1: Register User
async function testRegisterUser() {
    const response = await axios.post(`${BASE_URL}/api/users/register`, {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
    });

    assert(response.status === 201, 'Expected status 201');
    assert(response.data.message === 'User registered successfully', 'Expected success message');
    assert(response.data.user.name === 'Test User', 'Expected user name');
    assert(response.data.user.email === 'test@example.com', 'Expected user email');
    assert(!response.data.user.password, 'Password should not be in response');
}

// Test 2: Register Duplicate User (Should Fail)
async function testRegisterDuplicateUser() {
    try {
        await axios.post(`${BASE_URL}/api/users/register`, {
            name: 'Test User',
            email: 'test@example.com',
            password: 'password123'
        });
        throw new Error('Should have failed with 409');
    } catch (error) {
        assert(error.response.status === 409, 'Expected status 409 for duplicate');
        assert(error.response.data.message.includes('already exists'), 'Expected duplicate message');
    }
}

// Test 3: Register with Missing Fields (Should Fail)
async function testRegisterMissingFields() {
    try {
        await axios.post(`${BASE_URL}/api/users/register`, {
            name: 'Test User'
        });
        throw new Error('Should have failed with 400');
    } catch (error) {
        assert(error.response.status === 400, 'Expected status 400 for missing fields');
    }
}

// Test 4: Login User
async function testLoginUser() {
    const response = await axios.post(`${BASE_URL}/api/users/login`, {
        email: 'test@example.com',
        password: 'password123'
    });

    assert(response.status === 200, 'Expected status 200');
    assert(response.data.message === 'Login successful', 'Expected success message');
    assert(response.data.token, 'Expected JWT token');
    assert(response.data.user.email === 'test@example.com', 'Expected user email');

    // Save token for protected routes
    authToken = response.data.token;
    log.info(`Token saved: ${authToken.substring(0, 20)}...`);
}

// Test 5: Login with Wrong Password (Should Fail)
async function testLoginWrongPassword() {
    try {
        await axios.post(`${BASE_URL}/api/users/login`, {
            email: 'test@example.com',
            password: 'wrongpassword'
        });
        throw new Error('Should have failed with 401');
    } catch (error) {
        assert(error.response.status === 401, 'Expected status 401 for wrong password');
    }
}

// Test 6: Login with Non-existent User (Should Fail)
async function testLoginNonExistentUser() {
    try {
        await axios.post(`${BASE_URL}/api/users/login`, {
            email: 'nonexistent@example.com',
            password: 'password123'
        });
        throw new Error('Should have failed with 404');
    } catch (error) {
        assert(error.response.status === 404, 'Expected status 404 for non-existent user');
    }
}

// Test 7: Get All Books (Public - No Auth)
async function testGetAllBooksPublic() {
    const response = await axios.get(`${BASE_URL}/api/books`);

    assert(response.status === 200, 'Expected status 200');
    assert(Array.isArray(response.data.books), 'Expected books array');
    assert(response.data.count !== undefined, 'Expected count field');
}

// Test 8: Create Book Without Auth (Should Fail)
async function testCreateBookNoAuth() {
    try {
        await axios.post(`${BASE_URL}/api/books`, {
            title: 'Test Book',
            author: 'Test Author',
            genre: 'Fiction',
            price: 299
        });
        throw new Error('Should have failed with 401');
    } catch (error) {
        assert(error.response.status === 401, 'Expected status 401 for no auth');
    }
}

// Test 9: Create Book With Auth
async function testCreateBookWithAuth() {
    const response = await axios.post(`${BASE_URL}/api/books`, {
        title: 'Atomic Habits',
        author: 'James Clear',
        genre: 'Self-Help',
        price: 499,
        inStock: true
    }, {
        headers: {
            'Authorization': `Bearer ${authToken}`
        }
    });

    assert(response.status === 201, 'Expected status 201');
    assert(response.data.message === 'Book created successfully', 'Expected success message');
    assert(response.data.book.title === 'Atomic Habits', 'Expected book title');
    assert(response.data.book.price === 499, 'Expected book price');

    // Save book ID for later tests
    bookId = response.data.book._id;
    log.info(`Book ID saved: ${bookId}`);
}

// Test 10: Create Book with Missing Fields (Should Fail)
async function testCreateBookMissingFields() {
    try {
        await axios.post(`${BASE_URL}/api/books`, {
            title: 'Test Book'
        }, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        throw new Error('Should have failed with 400');
    } catch (error) {
        assert(error.response.status === 400, 'Expected status 400 for missing fields');
    }
}

// Test 11: Create Book with Negative Price (Should Fail)
async function testCreateBookNegativePrice() {
    try {
        await axios.post(`${BASE_URL}/api/books`, {
            title: 'Test Book',
            author: 'Test Author',
            genre: 'Fiction',
            price: -100
        }, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        throw new Error('Should have failed with 400');
    } catch (error) {
        assert(error.response.status === 400, 'Expected status 400 for negative price');
    }
}

// Test 12: Get All Books (Should Include Created Book)
async function testGetAllBooksWithData() {
    const response = await axios.get(`${BASE_URL}/api/books`);

    assert(response.status === 200, 'Expected status 200');
    assert(response.data.books.length > 0, 'Expected at least one book');
    assert(response.data.count > 0, 'Expected count > 0');
}

// Test 13: Get Book by ID (Public - No Auth)
async function testGetBookById() {
    const response = await axios.get(`${BASE_URL}/api/books/${bookId}`);

    assert(response.status === 200, 'Expected status 200');
    assert(response.data.book._id === bookId, 'Expected correct book ID');
    assert(response.data.book.title === 'Atomic Habits', 'Expected correct book title');
}

// Test 14: Get Book by Invalid ID (Should Fail)
async function testGetBookByInvalidId() {
    try {
        await axios.get(`${BASE_URL}/api/books/invalid-id`);
        throw new Error('Should have failed with 400');
    } catch (error) {
        assert(error.response.status === 400, 'Expected status 400 for invalid ID');
    }
}

// Test 15: Get Non-existent Book (Should Fail)
async function testGetNonExistentBook() {
    try {
        await axios.get(`${BASE_URL}/api/books/507f1f77bcf86cd799439011`);
        throw new Error('Should have failed with 404');
    } catch (error) {
        assert(error.response.status === 404, 'Expected status 404 for non-existent book');
    }
}

// Test 16: Update Book Without Auth (Should Fail)
async function testUpdateBookNoAuth() {
    try {
        await axios.put(`${BASE_URL}/api/books/${bookId}`, {
            title: 'Updated Title',
            author: 'James Clear',
            genre: 'Self-Help',
            price: 599
        });
        throw new Error('Should have failed with 401');
    } catch (error) {
        assert(error.response.status === 401, 'Expected status 401 for no auth');
    }
}

// Test 17: Update Book With Auth
async function testUpdateBookWithAuth() {
    const response = await axios.put(`${BASE_URL}/api/books/${bookId}`, {
        title: 'Atomic Habits - Updated',
        author: 'James Clear',
        genre: 'Self-Help',
        price: 599,
        inStock: true
    }, {
        headers: {
            'Authorization': `Bearer ${authToken}`
        }
    });

    assert(response.status === 200, 'Expected status 200');
    assert(response.data.message === 'Book updated successfully', 'Expected success message');
    assert(response.data.book.title === 'Atomic Habits - Updated', 'Expected updated title');
    assert(response.data.book.price === 599, 'Expected updated price');
}

// Test 18: Update Non-existent Book (Should Fail)
async function testUpdateNonExistentBook() {
    try {
        await axios.put(`${BASE_URL}/api/books/507f1f77bcf86cd799439011`, {
            title: 'Updated Title',
            author: 'Test Author',
            genre: 'Fiction',
            price: 299
        }, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        throw new Error('Should have failed with 404');
    } catch (error) {
        assert(error.response.status === 404, 'Expected status 404 for non-existent book');
    }
}

// Test 19: Delete Book Without Auth (Should Fail)
async function testDeleteBookNoAuth() {
    try {
        await axios.delete(`${BASE_URL}/api/books/${bookId}`);
        throw new Error('Should have failed with 401');
    } catch (error) {
        assert(error.response.status === 401, 'Expected status 401 for no auth');
    }
}

// Test 20: Delete Book With Auth
async function testDeleteBookWithAuth() {
    const response = await axios.delete(`${BASE_URL}/api/books/${bookId}`, {
        headers: {
            'Authorization': `Bearer ${authToken}`
        }
    });

    assert(response.status === 200, 'Expected status 200');
    assert(response.data.message === 'Book deleted successfully', 'Expected success message');
}

// Test 21: Verify Book is Deleted
async function testVerifyBookDeleted() {
    try {
        await axios.get(`${BASE_URL}/api/books/${bookId}`);
        throw new Error('Should have failed with 404');
    } catch (error) {
        assert(error.response.status === 404, 'Expected status 404 for deleted book');
    }
}

// Test 22: Test Invalid Token (Should Fail)
async function testInvalidToken() {
    try {
        await axios.post(`${BASE_URL}/api/books`, {
            title: 'Test Book',
            author: 'Test Author',
            genre: 'Fiction',
            price: 299
        }, {
            headers: {
                'Authorization': 'Bearer invalid-token-here'
            }
        });
        throw new Error('Should have failed with 403');
    } catch (error) {
        assert(error.response.status === 403, 'Expected status 403 for invalid token');
    }
}

// Main test runner
async function runAllTests() {
    console.log(`${colors.bold}${colors.blue}
╔════════════════════════════════════════════════════════════╗
║         Book Catalog API - Automated Test Suite           ║
╚════════════════════════════════════════════════════════════╝
${colors.reset}`);

    log.info(`Testing API at: ${BASE_URL}`);
    log.info('Starting tests...\n');

    // User Authentication Tests
    log.section('📝 USER AUTHENTICATION TESTS');
    await runTest('Test 1: Register User', testRegisterUser);
    await runTest('Test 2: Register Duplicate User (Should Fail)', testRegisterDuplicateUser);
    await runTest('Test 3: Register with Missing Fields (Should Fail)', testRegisterMissingFields);
    await runTest('Test 4: Login User', testLoginUser);
    await runTest('Test 5: Login with Wrong Password (Should Fail)', testLoginWrongPassword);
    await runTest('Test 6: Login with Non-existent User (Should Fail)', testLoginNonExistentUser);

    // Book CRUD Tests
    log.section('📚 BOOK CRUD TESTS');
    await runTest('Test 7: Get All Books (Public - No Auth)', testGetAllBooksPublic);
    await runTest('Test 8: Create Book Without Auth (Should Fail)', testCreateBookNoAuth);
    await runTest('Test 9: Create Book With Auth', testCreateBookWithAuth);
    await runTest('Test 10: Create Book with Missing Fields (Should Fail)', testCreateBookMissingFields);
    await runTest('Test 11: Create Book with Negative Price (Should Fail)', testCreateBookNegativePrice);
    await runTest('Test 12: Get All Books (Should Include Created Book)', testGetAllBooksWithData);
    await runTest('Test 13: Get Book by ID (Public - No Auth)', testGetBookById);
    await runTest('Test 14: Get Book by Invalid ID (Should Fail)', testGetBookByInvalidId);
    await runTest('Test 15: Get Non-existent Book (Should Fail)', testGetNonExistentBook);
    await runTest('Test 16: Update Book Without Auth (Should Fail)', testUpdateBookNoAuth);
    await runTest('Test 17: Update Book With Auth', testUpdateBookWithAuth);
    await runTest('Test 18: Update Non-existent Book (Should Fail)', testUpdateNonExistentBook);
    await runTest('Test 19: Delete Book Without Auth (Should Fail)', testDeleteBookNoAuth);
    await runTest('Test 20: Delete Book With Auth', testDeleteBookWithAuth);
    await runTest('Test 21: Verify Book is Deleted', testVerifyBookDeleted);

    // Security Tests
    log.section('🔒 SECURITY TESTS');
    await runTest('Test 22: Test Invalid Token (Should Fail)', testInvalidToken);

    // Summary
    console.log(`\n${colors.bold}${colors.blue}
╔════════════════════════════════════════════════════════════╗
║                      TEST SUMMARY                          ║
╚════════════════════════════════════════════════════════════╝
${colors.reset}`);

    console.log(`Total Tests:  ${totalTests}`);
    console.log(`${colors.green}Passed:       ${passedTests}${colors.reset}`);
    console.log(`${colors.red}Failed:       ${failedTests}${colors.reset}`);
    console.log(`Success Rate: ${((passedTests / totalTests) * 100).toFixed(2)}%`);

    if (failedTests === 0) {
        console.log(`\n${colors.green}${colors.bold}✓ ALL TESTS PASSED! 🎉${colors.reset}\n`);
        process.exit(0);
    } else {
        console.log(`\n${colors.red}${colors.bold}✗ SOME TESTS FAILED${colors.reset}\n`);
        process.exit(1);
    }
}

// Run tests
runAllTests().catch(error => {
    console.error(`${colors.red}Fatal error:${colors.reset}`, error.message);
    process.exit(1);
});
