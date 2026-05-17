function getNodeColor(type) {
  return {
    image: 'rgba(59,130,246,.4)',
    text: 'rgba(245,158,11,.5)',
    shape: 'rgba(239,68,68,.5)'
  }[type] || '#999';
}

export default function WireframePreview({ layout }) {
  const rootId = layout.rootNodes[0];
  const artboard = layout.nodes[rootId];

  const ratio = artboard.height / artboard.width;

  return (
    <div className="w-full flex justify-center">
      <div
        className="relative border border-zinc-700"
        style={{
          width: 400,
          height: 400 * ratio,
          background: '#111'
        }}
      >
        {artboard.children.map((childId) => {
          const node = layout.nodes[childId];

          return (
            <div
              key={childId}
              style={{
                position: 'absolute',
                left: `${node.nx * 100}%`,
                top: `${node.ny * 100}%`,
                width: `${node.nw * 100}%`,
                height: `${node.nh * 100}%`,
                background: getNodeColor(node.type),
                border: '1px solid rgba(255,255,255,.2)',
                overflow: 'hidden',
                fontSize: 10,
                padding: 4,
                color: 'white'
              }}
            >
              {node.data?.content || node.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}
