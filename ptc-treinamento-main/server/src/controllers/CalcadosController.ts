import { Request, Response } from 'express';
import prisma from '@database';

// Desafio geral:
export const criarcalcado = async (req: Request, res: Response) => {
    try {
        const { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque } = req.body;

        if (!nome_produto || !cor || !marca || !tamanho || !preco || !quantidade_em_estoque) {
            return res.status(400).json({ message: "Informações incompletas. Por favor, preencha todos os campos." });
        }

        const calcado = await prisma.calcado.create({
            data: { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque }
        });
        return res.status(201).json({ message: "Calçado armazenado com sucesso.", });
    } catch (error) {
        return res.status(400).json({ message: "Erro ao armazenar calçado", error });
    }

}       
export const lercalcados = async (req: Request, res: Response) => {
    try {
        const calcados = await prisma.calcado.findMany();
        
        if (!calcados) {
            return res.status(404).json({ message: "Nenhum calçado armazenado." });
        }

        return res.status(200).json(calcados);
    } catch (error) {
        return res.status(400).json({ message: "Erro ao buscar calçados", error });
    }
}
export const atualizarcalcado = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque } = req.body;
        const calcadoexiste = await prisma.calcado.findUnique({ where: { id: Number(id) } });
        if (!calcadoexiste) {
            return res.status(404).json({ message: "Calçado não encontrado." });
        }
        const calcado = await prisma.calcado.update({
            where: { id: Number(id) },
            data: { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque }
        });
        return res.status(200).json({message: "Calçado atualizado com sucesso!", });
    } catch (error) {
        return res.status(400).json({ message: "Erro ao atualizar calçado", error });
    }
}
export const deletarcalcado = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const calcadoexiste = await prisma.calcado.findUnique({ where: { id: Number(id) } });
        if (!calcadoexiste) {
            return res.status(404).json({ message: "Calçado não encontrado." });
        }
        const calcado = await prisma.calcado.delete({
             where: { id: Number(id) } 
            });
        return res.status(200).json({ message: "Calçado deletado com sucesso.",  });
    } catch (error){
        return res.status(400).json({ message: "Erro ao deletar calçado.", error });
    }
}

// Desafio extra:
import { acharcalcadoportamanho, acharcalcadopormarca, contarcalcados } from "../repositorie/UserRepositorie";
export const getcalcadosportamanho = async (req: Request, res: Response) => {
    try {
        const { tamanho } = req.params;

        const calcados = await acharcalcadoportamanho(Number(tamanho));

        if (!calcados.length) {
            return res.status(404).json({ message: "Nenhum calçado encontrado com esse tamanho." });
        }
        return res.status(200).json(calcados);
    } catch (error) {
        return res.status(400).json({ message: "Erro ao buscar calçados por tamanho", error });
    }
}
export const getcalcadospormarca = async (req: Request, res: Response) => {
    try {
        const { marca } = req.params;

        const calcados = await acharcalcadopormarca(marca);

        if (!calcados.length) {
            return res.status(404).json({ message: "Nenhum calçado encontrado com essa marca." });
        }

        return res.status(200).json(calcados);
    } catch (error) {
        return res.status(400).json({ message: "Erro ao buscar calçados por marca", error });
    }
}
export const getotalcalcados = async (req: Request, res: Response) => {
    try {
        const total = await contarcalcados();
        return res.status(200).json({ total_de_calcados: total });
    } catch (error) {
        return res.status(400).json({ message: "Erro ao contar calçados", error });
    }
}