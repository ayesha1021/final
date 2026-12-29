import packages from "../../data/packages.json";

export async function GET() {
     // TEMPORARY TEST: delay API response by 2 seconds
  //await new Promise((resolve) => setTimeout(resolve, 2000));

    return Response.json(packages);
}