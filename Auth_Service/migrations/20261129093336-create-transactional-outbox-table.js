'use strict';

const { DataTypes } = require('sequelize');

module.exports = {
    async up (queryInterface, Sequelize) {
        await queryInterface.createTable('transactional_outbox', {
            id: {
                type: DataTypes.UUID,
                allowNull: false,
                primaryKey: true
            },
            aggregateType: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            aggregateId: {
                type: DataTypes.UUID,
                allowNull: false
            },
            eventType: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            payload: {
                type: DataTypes.JSON,
                allowNull: false
            },
            status: {
                type: DataTypes.ENUM('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'),
                allowNull: false,
                defaultValue: 'PENDING'
            },
            createdAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updatedAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });

        await queryInterface.addIndex('transactional_outbox', ['status'], {
            name: 'transactional_outbox_status_index'
        });

        await queryInterface.addIndex('transactional_outbox', ['aggregateId', 'eventType'], {
            name: 'transactional_outbox_aggregateId_eventType_index'
        });

        await queryInterface.addIndex('transactional_outbox', ['eventType'], {
            name: 'transactional_outbox_eventType_index'
        });
    },

    async down (queryInterface, Sequelize) {
        await queryInterface.dropTable('transactional_outbox');
    }
};