export async function onRequestPost(context) {
  try {
    const { license_key } = await context.request.json();
    const productId = context.env.GUMROAD_PRODUCT_ID;

    if (!license_key || !productId) {
      return Response.json({ valid: false, error: 'Missing license key or server config.' }, { status: 400 });
    }

    const body = new URLSearchParams({
      product_id: productId,
      license_key: license_key.trim(),
      increment_uses_count: 'true'
    });

    const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      body
    });
    const data = await res.json();

    if (data.success && !data.purchase?.refunded && !data.purchase?.chargebacked) {
      return Response.json({ valid: true, email: data.purchase?.email || '' });
    }
    return Response.json({ valid: false, error: data.message || 'Invalid or refunded license key.' }, { status: 400 });
  } catch (err) {
    return Response.json({ valid: false, error: 'Verification service error.' }, { status: 500 });
  }
}
