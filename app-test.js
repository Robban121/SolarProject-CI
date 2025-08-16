let mongoose = require("mongoose");
let chai = require("chai");
let chaiHttp = require("chai-http");

// Assertion 
chai.should();
chai.use(chaiHttp);

// Sanity test
describe("Sanity Check", () => {
    it("should always pass this trivial test", () => {
        (true).should.equal(true);
    });
});

let app;
try {
    app = require("./app"); // now exports express app
    console.log("Server loaded successfully");
} catch (err) {
    console.error("Failed to load server:", err);
}

// ===== Your tests =====
describe('Planets API Suite', () => {
    describe('Fetching Planet Details', () => {
        it('it should fetch a planet named Mercury', (done) => {
            let payload = { id: 0 };
            chai.request(app)
                .post('/planet')
                .send(payload)
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.have.property('id').eql(0);
                    res.body.should.have.property('name').eql('Mercury');
                    done();
                });
        });
        // ... rest of your tests unchanged
    });
});

describe('Testing Other Endpoints', () => {
    describe('it should fetch OS Details', () => {
        it('it should fetch OS details', (done) => {
            chai.request(app)
                .get('/os')
                .end((err, res) => {
                    res.should.have.status(200);
                    done();
                });
        });
    });

    describe('it should fetch Live Status', () => {
        it('it checks Liveness endpoint', (done) => {
            chai.request(app)
                .get('/live')
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.have.property('status').eql('live');
                    done();
                });
        });
    });

    describe('it should fetch Ready Status', () => {
        it('it checks Readiness endpoint', (done) => {
            chai.request(app)
                .get('/ready')
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.have.property('status').eql('ready');
                    done();
                });
        });
    });
});
