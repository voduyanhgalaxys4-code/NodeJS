const { getDB } = require('../config/db');
const { ObjectId } = require('mongodb');

class Task {
    static getCollection() {
        return getDB().collection('tasks');
    }

    static async getAll() {
        return await this.getCollection().find().toArray();
    }

    static async getById(id) {
        return await this.getCollection().findOne({
            _id: new ObjectId(id)
        });
    }

    static async create(task) {
        return await this.getCollection().insertOne(task);
    }

    static async update(id, task) {
        return await this.getCollection().updateOne(
            { _id: new ObjectId(id) },
            { $set: task }
        );
    }

    static async delete(id) {
        return await this.getCollection().deleteOne({
            _id: new ObjectId(id)
        });
    }
}

module.exports = Task;