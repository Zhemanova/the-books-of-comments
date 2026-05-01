import { expect } from 'chai';
import gqlRequest from "../../../utils/gqlRequest.js";
import { userCreateI, userUpdateByIdI } from "./data.js"
import { userCreateQ, userUpdateByIdQ } from "./queries.js";

let postData = null
let respData = null
let userId = null

before('BEFORE MAIN DESCRIBE HOOK ===', () => {
    console.log(' ===== BEFORE MAIN DESCRIBE HOOK =====');
})
describe('user create', () => {
    before('=== BEFORE NESTED DESCRIBE HOOK ===', () => {
        console.log(' ===== BEFORE NESTED DESCRIBE HOOK =====');
    })
    describe('user create - POSITIVE', () => {
        before('BEFORE HOOK ===> 1', () => {
            console.log(' ===== BEFORE HOOK ===> 1 =====');
        })
        beforeEach('BEFORE EACH HOOK ===', () => {
            console.log(' ===== BEFORE EACH HOOK =====');
        })

        after('AFTER HOOK ===> 1', () => {
            console.log(' ===== AFTER HOOK ===> 1 =====');
        })
        it('user create', (done) => {
            postData = {
                query: userCreateQ,
                variables: userCreateI
            }
            gqlRequest(postData)
                .expect(200)
                .end((err, res) => {
                    if (err) return done(err)
                    userId = res.body.data.userCreate._id;
                    console.log(res.body.data)
                    done()
                })
        })

        it('user update by id', (done) => {
            postData = {
                query: userUpdateByIdQ,
                variables: {
                    userInput: {
                        userId: userId,
                        ... userUpdateByIdI
                    }
                }
            }
            gqlRequest(postData)
                .expect(200)
                .end((err, res) => {
                    if (err) return done(err)
                    respData = res.body.data.userUpdateById;
                    console.log(respData)
                    console.log(" --- Successfully updated ---");
                    expect(respData.firstName).eq(userUpdateByIdI.firstName)
                    expect(respData.lastName).eq(userUpdateByIdI.lastName)
                    done()
                })
        })
    })

    describe('user create - NEGATIVE', () => {

    })
})