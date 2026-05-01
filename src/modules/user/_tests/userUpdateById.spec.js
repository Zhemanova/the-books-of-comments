import { expect } from 'chai'
import gqlRequest from "../../../utils/gqlRequest.js";
import generateId from "../../../utils/generateId.js";
import { userCreateQ, userUpdateByIdQ} from './queries.js'
import { userCreateI, userUpd, userUpdNoLN} from './data.js'

let postData = null
let respData = null
let userIdC = null

describe("USER CREATE", () => {
  describe("USER CREATE - POSITIVE", () => {
    before("should create a user", (done) => {
      postData = {
        query: userCreateQ,
        variables: userCreateI
      }
      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.data.userCreate
          console.log("BEFORE HOOK ===>>>", respData)
          userIdC=respData._id
          return done();
        });
    })
    it("user update by Id", (done) => {
      postData = {
        query: userUpdateByIdQ,
        variables: {
          userInput: {
            userId: userIdC,
            ...userUpd
          }
        }
      }
      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.data.userUpdateById
          console.log("UPDATED USER===>", respData)
          return done();
        });
    })
  })
  describe("USER CREATE - NEGATIVE", () => {
    it("should not update the user by Id with no last name", (done) => {
      postData = {
        query: userUpdateByIdQ,
        variables: {
          userInput: {
            userId: userIdC,
            ...userUpdNoLN
          }
        }
      }
      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.errors[0].message
          console.log("NEGATIVE NO LAST NAME===>", respData)
          expect(respData).eq('Last name cannot be empty.')
          return done();
        });
    })
    it("should not update the user by Id with no id", (done) => {
      postData = {
        query: userUpdateByIdQ,
        variables: {
          userInput: {
            userId: "",
            ...userUpdNoLN
          }
        }
      }
      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.errors[0].message
          console.log("NEGATIVE NO ID===>", respData)
         expect(respData).eq('User ID must be provided.')
          return done();
        });
    })
    it("should not update the user by Id with with generated id", (done) => {
      postData = {
        query: userUpdateByIdQ,
        variables: {
          userInput: {
            userId: generateId(),
            ...userUpd
          }
        }
      }
      gqlRequest(postData)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          respData = res.body.errors[0].message
          console.log("NEGATIVE GENERATED ID===>", respData)
          expect(respData).eq('User not found.')
          return done();
        });
    })

  })
})
