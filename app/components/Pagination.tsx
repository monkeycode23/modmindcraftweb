import React from 'react'

export default function Pagination({currentPage,totalPages,onChangePage}) {
  return (
     <div className=" flex gap-2 items-center">
          {/* Botón Anterior */}
          <button
            onClick={() => {
                if(currentPage > 1) return 
                onChangePage(currentPage - 1)
            }}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded-md border ${
              currentPage === 1
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-zinc-800 hover:bg-zinc-700 text-white"
            }`}
          >
            &laquo; Anterior
          </button>

          {/* Botones de páginas */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
               onClick={() => {
                 
                onChangePage(page)
            }}
             
              className={`px-3 py-1 rounded-md border ${
                page === currentPage
                  ? "bg-blue-600 text-white"
                  : "border-white/20 text-gray-300"
              }`}
            >
              {page}
            </button>
          ))}

          {/* Botón Siguiente */}
          <button

           onClick={() => {
                if(currentPage < 1) return 
                onChangePage(currentPage + 1)
            }}
          
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded-md border ${
              currentPage === totalPages
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-zinc-800 hover:bg-zinc-700 text-white"
            }`}
          >
            Siguiente &raquo;
          </button>
        </div>
  )
}
