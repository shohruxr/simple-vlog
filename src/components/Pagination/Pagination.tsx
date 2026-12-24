import './Pagination.css'
function Pagination({ page, setPage }) {
  return (
    <div className="pagination">
      <button onClick={() => setPage((prev) => prev - 1)} disabled={page === 1}>
        ← Previous
      </button>
      <span>{page}</span>
      <button onClick={() => setPage((prev) => prev + 1)}>Next →</button>
    </div>
  );
}
export default Pagination;
