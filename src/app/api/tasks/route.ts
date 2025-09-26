import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET - Fetch all tasks
export const GET = async () => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy : {
                createdAt : 'desc'
            }
        })

        return NextResponse.json(tasks)
    } catch (error) {
        return NextResponse.json(
            { error : "Failed to fetch tasks"}, {status : 500}
        )
    }
}


// POST - Create a new Task
export const POST = async (request : NextRequest) => {
    try {
        const body = await request.json()
        const { title, description, deadline} = body

        console.log("title ::: ", title)
        console.log("description ::: ", description) 
        console.log("deadline :::  ", deadline ) 

        
        if(!title || !deadline) {
            return NextResponse.json(
                { error : "Title and Deadline is required"}, { status : 400 }
            )
        }

        const task = await prisma.task.create({
            data : {
                title,
                description : description || null,
                deadline : new Date (deadline)
            }
        })

        return NextResponse.json(task, { status : 201 })

    } catch (error) {
        return NextResponse.json(
            { error : "Failed to create task" }, { status : 400 }
        )
    }
}