const Pagination = ({
    page,
    totalPages,
    nextPage,
    previousPage
}) => {
    return (
        <div className="flex gap-4 justify-center items-center mt-5 mb-5">

            <button
                disabled={page === 1}
                onClick={previousPage}
                className="bg-blue-950 text-white rounded h-7 w-20 disabled:opacity-40 hover:bg-amber-700"
            >
                Previous
            </button>

            <h4>
                Page {page} of {totalPages}
            </h4>

            <button
                disabled={page === totalPages}
                onClick={nextPage}
                className="bg-blue-950 text-white rounded h-7 w-20 disabled:opacity-40 hover:bg-amber-700"
            >
                Next
            </button>

        </div>
    );
};

export default Pagination;