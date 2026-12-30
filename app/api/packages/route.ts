import packages from "../../data/packages.json";

export async function GET() {
    
    return Response.json(packages);
}