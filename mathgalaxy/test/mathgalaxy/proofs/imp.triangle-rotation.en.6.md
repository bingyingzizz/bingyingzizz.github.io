# imp.triangle-rotation · implication · draft translation

**4. (Extension)** We may assume that the two triangles are the cone triangles of $f_{1}, f_{2}$. Given $u : K_{1} \to K_{2}$ and $v : L_{1} \to L_{2}$ such that $v f_{1} = f_{2} u$ holds in $\mathbf{K}$, by `def.homotopy` this means $v f_{1} - f_{2} u = d s + s d$. Define
$$w = \begin{pmatrix} u & 0 \\ s & v \end{pmatrix} : M(f_{1}) \to M(f_{2}), \qquad w(k, l) = (uk,\ vl + sk).$$
We have $d w(k,l) = (-duk,\ f_{2}uk + dvl + dsk)$ and $w d(k,l) = (-udk,\ vf_{1}k + vdl - sdk)$, and the homotopy equation shows that they coincide. Also $w \iota_{1} = \iota_{2} v$ and $\pi_{2} w = u[1] \pi_{1}$. Hence $(u, v, w)$ is a morphism of triangles.

> continued in proofs/imp.triangle-rotation.en.7.md
