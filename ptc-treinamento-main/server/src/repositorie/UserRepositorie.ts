import prisma from "@database";
export const acharcalcadoportamanho = async (tamanho: number) => {
    const calcados = await prisma.calcado.findMany({
        where: { tamanho }
    });
    return calcados;
}
export const acharcalcadopormarca = async (marca: string) => {
    const calcados = await prisma.calcado.findMany({
        where: { marca }
    });
    return calcados;
}
export const contarcalcados = async () => {
    const total = await prisma.calcado.count();
    return total;
}