# imp.sphere2-orientable · implication · draft translation

prop.sphere-manifold + prop.sphere-atlas + lem.biholomorphic-orientation + def.topological-orientability ⇒ prop.sphere2-orientable

Conjugating one stereographic chart makes the transition map biholomorphic

By `prop.sphere-manifold`, take the two-dimensional manifold and identify the planes in the two charts of `prop.sphere-atlas` with the complex plane. The original transition map is $z\mapsto z/|z|^2=1/\bar z$. Composing the second coordinate chart with complex conjugation makes both the transition map and its inverse $z\mapsto1/z$, holomorphic on the punctured complex plane. By `lem.biholomorphic-orientation` the transition map preserves local orientation, satisfying `def.topological-orientability`.

[Chinese original](./imp.sphere2-orientable.md)
