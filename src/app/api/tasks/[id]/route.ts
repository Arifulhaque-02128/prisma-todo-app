import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export const DELETE = async (request : NextRequest, { params } : {params : { id : string }}) => {

    try {
        await prisma.task.delete({
            where : { id : params.id}
        })

        return NextResponse.json({message : "Task deleted successfully."})

    } catch (error) {
        return NextResponse.json({
            error : "Failed to delete task."
        }, { status : 500 })
    }

}

export const PUT = async (request : NextRequest, {params} : {params : {id : string}}) => {
    try {
        const body = await request.json();
        const { title, description, completed} = body;
        await prisma.task.update({
            where : { id : params.id},
            data : {
                ...(title && {title}),
                ...(description !== undefined && {description} ),
                ...(completed !== undefined && { completed })
            }
        })

        return NextResponse.json({message : "Task Updated Succcessfully."})
    } catch (error) {
        return NextResponse.json({ error : "Failed to update task"}, { status : 400 })
    }
}