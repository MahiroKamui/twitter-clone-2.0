import { checkUser } from "@/lib/checkUser";



export default async function POST(req: Request) {
    const checkSession = await checkUser()
    console.log(checkSession)
    return Response.json({res: "Account created", ok: true})
}