# imp.subdivision-mesh · implication · draft translation

**Diameter.** If $F\subset G$ has vertex numbers $a<b$, then $b_G$ is a combination of $b_F$ and the average of the remaining vertices, specifically `def.convex-combination` with weights $a/b$ and $1-a/b$. Both lie in $|G|$, so the distance between the barycenters $b_F,b_G$ is at most $1-a/b\le d/(d+1)$ times the diameter of $|G|$. Any difference between two points is a convex combination of vertex differences (multiply the two sets of barycentric coordinates), so vertex pairs control the diameter. Zero-dimensional diameters are already zero. After subdivision the vertices are again placed at barycenters by the same rule and the dimension is still $d$, so the estimate iterates.

[Chinese original](./imp.subdivision-mesh.md)
