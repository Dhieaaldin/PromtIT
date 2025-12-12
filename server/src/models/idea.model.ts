import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Idea extends Model {
    public id!: number;
    public content!: string;
    public generatedPrompt!: string;
    public userId!: number;
}

Idea.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    generatedPrompt: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    tableName: 'ideas'
});
