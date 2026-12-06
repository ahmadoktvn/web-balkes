import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;

    if (!secret) {
      return NextResponse.json(
        { message: "SANITY_REVALIDATE_SECRET belum dikonfigurasi." },
        { status: 500 }
      );
    }

    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      req,
      secret
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Signature webhook tidak valid." },
        { status: 401 }
      );
    }

    revalidateTag("sanity-content", { expire: 0 });
    if (body?._type) {
      revalidateTag(body._type, { expire: 0 });
    }
    revalidatePath("/", "layout");

    return NextResponse.json({
      revalidated: true,
      type: body?._type ?? "all",
      now: Date.now(),
    });
  } catch (err) {
    console.error("Sanity revalidate error:", err);
    return NextResponse.json(
      { message: "Gagal memproses webhook revalidasi." },
      { status: 500 }
    );
  }
}
