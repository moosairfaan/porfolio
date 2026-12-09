export default function Project({ project, selected, tabIndex, onSelect, row }) {
  return (
    <button
      type="button"
      role="radio"
      data-index={project.index}
      aria-checked={selected}
      aria-controls="work-detail"
      tabIndex={tabIndex}
      className="index-row"
      style={{ '--row': row }}
      onClick={onSelect}
    >
      <span className="index-num">{project.index}</span>
      <span>
        <span className="index-title">{project.name}</span>
        <span className="index-meta">{project.subtitle}</span>
      </span>
    </button>
  )
}
