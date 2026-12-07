document
  .getElementById("payphone-link")
  ?.addEventListener("click", function (e) {
    e.preventDefault();
    const cantidadInput = document
      .getElementById("cantidad")
      .value.trim()
      .replace(",", ".");

    if (!/^\d+(\.\d{1,2})?$/.test(cantidadInput)) {
      alert("Por favor, ingresa una cantidad valida con maximo 2 decimales.");
      document.getElementById("cantidad").focus();
      return;
    }

    const cantidad = parseFloat(cantidadInput);

    if (!Number.isFinite(cantidad) || !cantidad || cantidad <= 0) {
      alert("Por favor, ingresa una cantidad válida y mayor a cero.");
      document.getElementById("cantidad").focus();
      return;
    }

    const referencia = document.getElementById("referencia").value.trim();
    const cantidadNormalizada = cantidad.toFixed(2);
    const basePath = (document.body.dataset.basepath || "").replace(/\/+$/, "");
    const url =
      `${basePath}/pago?cantidad=` +
      encodeURIComponent(cantidadNormalizada) +
      `&referencia=` +
      encodeURIComponent(referencia || "Pago Estudiantil") +
      `&vista=pasarela`;
    window.open(url, "_blank");
  });
