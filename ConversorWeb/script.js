// ConvertApp - Conversor de Unidades

// --- ARREGLO de conversiones disponibles por categoría ---
var conversiones = {
  temperatura: [
    { tipo: "Celsius a Fahrenheit",    formula: "°F = (°C × 9/5) + 32" },
    { tipo: "Fahrenheit a Celsius",    formula: "°C = (°F − 32) × 5/9" },
    { tipo: "Celsius a Kelvin",        formula: "K = °C + 273.15"       }
  ],
  peso: [
    { tipo: "Kilogramos a Libras",     formula: "lb = kg × 2.2046"  },
    { tipo: "Libras a Kilogramos",     formula: "kg = lb / 2.2046"  },
    { tipo: "Gramos a Kilogramos",     formula: "kg = g / 1000"     }
  ],
  distancia: [
    { tipo: "Kilómetros a Millas",     formula: "mi = km × 0.6214"  },
    { tipo: "Millas a Kilómetros",     formula: "km = mi / 0.6214"  },
    { tipo: "Metros a Pies",           formula: "ft = m × 3.2808"   }
  ]
};

// --- FUNCIÓN POR EXPRESIÓN: calcular según el tipo elegido ---
var calcular = function(tipo, valor) {
  // Switch para seleccionar la fórmula correcta
  switch (tipo) {
    case "Celsius a Fahrenheit":  return (valor * 9/5) + 32;
    case "Fahrenheit a Celsius":  return (valor - 32) * 5/9;
    case "Celsius a Kelvin":      return valor + 273.15;
    case "Kilogramos a Libras":   return valor * 2.2046;
    case "Libras a Kilogramos":   return valor / 2.2046;
    case "Gramos a Kilogramos":   return valor / 1000;
    case "Kilómetros a Millas":   return valor * 0.6214;
    case "Millas a Kilómetros":   return valor / 0.6214;
    case "Metros a Pies":         return valor * 3.2808;
    default: return null;
  }
};

// --- FUNCIÓN: Cargar opciones en el select de tipo ---
function cargarOpciones(categoria) {
  var $select = $('#tipo').empty();  // jQuery: limpiar select

  var lista = conversiones[categoria];  // arreglo según categoría

  // Ciclo for para agregar cada opción al select
  for (var i = 0; i < lista.length; i++) {
    $select.append('<option value="' + lista[i].tipo + '">' + lista[i].tipo + '</option>');
  }
}

// --- FUNCIÓN: Obtener la fórmula del tipo seleccionado ---
function obtenerFormula(categoria, tipo) {
  var lista = conversiones[categoria];
  for (var i = 0; i < lista.length; i++) {  // ciclo de búsqueda
    if (lista[i].tipo === tipo) {            // condicional
      return lista[i].formula;
    }
  }
  return '';
}

// --- FUNCIÓN: Mostrar el resultado en pantalla ---
function mostrarResultado(tipo, valor, resultado, formula) {
  var aprobado = resultado !== null;  // booleano

  if (aprobado) {  // condicional
    $('#res-valor').text(valor + ' → ' + resultado.toFixed(4));
    $('#res-formula').text('Fórmula: ' + formula);
    $('#resultado').slideDown(300).removeClass('oculto');
  }
}

// =============================================
// EVENTOS jQuery
// =============================================
$(document).ready(function() {

  // Evento: cambio de categoría
  $('#categoria').on('change', function() {
    var categoria = $(this).val();  // string: categoría seleccionada

    if (categoria !== '') {
      cargarOpciones(categoria);                          // llamada a función
      $('#opciones-conversion').slideDown(300).removeClass('oculto');
      $('#resultado').hide();
      $('#error').addClass('oculto');
      $('#valor').val('');
    } else {
      $('#opciones-conversion').hide();
      $('#resultado').hide();
    }
  });

  // Evento: clic en botón convertir
  $('#btn-convertir').on('click', function() {
    var categoria = $('#categoria').val();   // string
    var tipo      = $('#tipo').val();        // string
    var valor     = parseFloat($('#valor').val());  // número

    // Validación con condicional
    if (isNaN(valor)) {
      $('#error').text('Ingresa un número válido.').removeClass('oculto');
      $('#resultado').hide();
      return;
    }

    $('#error').addClass('oculto');

    var resultado = calcular(tipo, valor);         // llamada a función por expresión
    var formula   = obtenerFormula(categoria, tipo); // llamada a función

    mostrarResultado(tipo, valor, resultado, formula); // llamada a función
  });

});