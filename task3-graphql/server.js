const express = require('express');
const mongoose = require('mongoose');
const { ApolloServer, gql } = require('apollo-server-express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb://localhost:27017/codveda_graphql')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
    isActive: Boolean!
    createdAt: String!
  }
  input UserInput {
    name: String!
    email: String!
    age: Int
    isActive: Boolean
  }
  type Query {
    users: [User!]!
    user(id: ID!): User
    activeUsers: [User!]!
  }
  type Mutation {
    createUser(input: UserInput!): User!
    updateUser(id: ID!, input: UserInput!): User!
    deleteUser(id: ID!): Boolean!
  }
`;
const resolvers = {
  Query: {
    users: async () => await User.find(),
    user: async (_, { id }) => await User.findById(id),
    activeUsers: async () => await User.find({ isActive: true })
  },
  Mutation: {
    createUser: async (_, { input }) => {
      const user = new User(input);
      await user.save();
      return user;
    },
    updateUser: async (_, { id, input }) => {
      return await User.findByIdAndUpdate(id, input, { new: true });
    },
    deleteUser: async (_, { id }) => {
      const result = await User.findByIdAndDelete(id);
      return !!result;
    }
  }
};
const server = new ApolloServer({ typeDefs, resolvers });
async function startServer() {
  await server.start();
  server.applyMiddleware({ app });
  const PORT = process.env.PORT || 5004;
  app.listen(PORT, () => {
    console.log(`🚀 GraphQL Server running on http://localhost:${PORT}${server.graphqlPath}`);
  });
}
startServer();
