import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '../../data.json');

class DataService {
    async _readData() {
        try {
            const content = await fs.readFile(DATA_PATH, 'utf-8');
            const data = JSON.parse(content);
            
            // Normalização básica para evitar problemas com espaços no JSON original
            return {
                monstros: data.cartasDeMonstro || [],
                magias: data['cartas de magia'] || [],
                armadilhas: data.cartasDeArmadilha || []
            };
        } catch (error) {
            console.error('Erro ao ler data.json:', error);
            return { monstros: [], magias: [], armadilhas: [] };
        }
    }

    async _writeData(data) {
        try {
            const formattedData = {
                cartasDeMonstro: data.monstros,
                'cartas de magia': data.magias,
                cartasDeArmadilha: data.armadilhas
            };
            await fs.writeFile(DATA_PATH, JSON.stringify(formattedData, null, 4));
        } catch (error) {
            console.error('Erro ao escrever no data.json:', error);
            throw new Error('Falha na persistência dos dados');
        }
    }

    async getAll(category) {
        const data = await this._readData();
        return data[category] || [];
    }

    async getById(category, id) {
        const items = await this.getAll(category);
        return items.find(item => item.id === parseInt(id));
    }

    async create(category, newItem) {
        const data = await this._readData();
        const items = data[category];
        
        const lastId = items.length > 0 ? Math.max(...items.map(i => i.id)) : 0;
        const itemWithId = { ...newItem, id: lastId + 1 };
        
        items.push(itemWithId);
        await this._writeData(data);
        return itemWithId;
    }

    async delete(category, id) {
        const data = await this._readData();
        const initialLength = data[category].length;
        
        data[category] = data[category].filter(item => item.id !== parseInt(id));
        
        if (data[category].length === initialLength) {
            return false;
        }

        await this._writeData(data);
        return true;
    }
}

export default new DataService();
