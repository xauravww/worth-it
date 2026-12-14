import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";
  const city = searchParams.get("city")?.trim() || "all";
  const level = searchParams.get("level")?.trim() || "all";
  const offset = Number(searchParams.get("offset")) || 0;
  const limit = Math.min(Number(searchParams.get("limit")) || 30, 100);

  const where: any = { AND: [] };

  if (q) {
    where.AND.push({
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { company: { contains: q, mode: "insensitive" } },
        { location: { contains: q, mode: "insensitive" } },
      ],
    });
  }

  if (city !== "all") {
    where.AND.push({ location: { contains: city, mode: "insensitive" } });
  }

  if (level === "intern") {
    where.AND.push({ title: { contains: "intern", mode: "insensitive" } });
  } else if (level === "senior") {
    where.AND.push({
      OR: [
        { title: { contains: "senior", mode: "insensitive" } },
        { title: { contains: "staff", mode: "insensitive" } },
        { title: { contains: "lead", mode: "insensitive" } },
        { title: { contains: "principal", mode: "insensitive" } },
      ],
    });
  }

  const finalWhere = where.AND.length > 0 ? where : undefined;

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where: finalWhere,
      orderBy: { updatedAt: "desc" },
      skip: offset,
      take: limit,
    }),
    prisma.job.count({ where: finalWhere }),
  ]);

  return NextResponse.json({ jobs, total });
}
