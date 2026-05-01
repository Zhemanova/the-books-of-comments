import { expect } from 'chai'
import gqlRequest from "../../../utils/gqlRequest.js";
import { userCreateQ, userCreateQInv } from './queries.js'
import { userCreateI, userCreateNoFN, userCreateNoLN } from './data.js'

let postData = null
let respData = null

describe("USER CREATE", () => {
  describe("USER CREATE - POSITIVE", () => {
    it("should create a user", (done) => {
      postData = {
        query: userCreateQ,
        variables: userCreateI
      }

      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.data.userCreate
          console.log(respData)
          expect(respData.firstName).eq(userCreateI.userInput.firstName)
          expect(respData.lastName).eq(userCreateI.userInput.lastName)
          return done();
        });
    })
  })
  describe("USER CREATE - NEGATIVE", () => {
    it.skip("invalid schema", (done) => {
      postData = {
        query: userCreateQInv,
        variables: userCreateI
      }
      gqlRequest(postData)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.errors[0].message
          //expect(respData).eq( 'Cannot query field "firstName_" on type "User". Did you mean "firstName" or "lastName"?')
          return done();
        });
    })
    it("should not create a user without first name", (done) => {
      postData = {
        query: userCreateQ,
        variables: userCreateNoFN
      }

      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.errors[0].message
          expect(respData).eq( `Required firstname hasn't been provided`)
          return done();
        });
    })
    it("should not create a user without last name", (done) => {
      postData = {
        query: userCreateQ,
        variables: userCreateNoLN
      }

      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.errors[0].message
          expect(respData).eq( `Required lastname hasn't been provided`)
          return done();
        });
    })
  })
})
