export const userCreateQ = `mutation UserCreate($userInput: UserCreateInput!) {
  userCreate(userInput: $userInput) {
    _id
    firstName
    lastName
  }
}`

export const userCreateQInv = `mutation UserCreate($userInput: UserCreateInput!) {
  userCreate(userInput: $userInput) {
    firstName_
    lastName
    _id
  }
}`


export const userGetByIdQ = `query UserGetById($userId: ID!) {
  userGetById(userId: $userId) {
    _id
    firstName
    lastName
  }
}`

export const userUpdateByIdQ = `mutation UserUpdateById($userInput: UserUpdateInput!) {
  userUpdateById(userInput: $userInput) {
    _id
    firstName
    lastName
  }
}`
