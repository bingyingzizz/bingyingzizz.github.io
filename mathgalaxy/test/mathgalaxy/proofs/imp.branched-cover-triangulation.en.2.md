# imp.branched-cover-triangulation · implication · draft translation

**Adapted triangulation.** By `prop.branched-cover-degree`, there are only finitely many branch values. By `thm.rado`, take a finite simplicial triangulation of $X$. Insert each branch value that is not yet a vertex into the relative interior of the simplex containing it. Subdivide that simplex by coning from the new point to its boundary, and subdivide every simplex containing it by joining the same subdivision to the opposite face. This gives compatible subdivisions on common faces. Then apply one barycentric subdivision as in `def.barycentric-subdivision`, identifying its realization by `lem.subdivision-mesh`. Each new simplex corresponds to a chain of faces and has at most one original vertex, h

> continued in proofs/imp.branched-cover-triangulation.en.3.md
