# imp.orthonormal-coordinates · implication · draft translation

def.orthonormal-family + def.linear-independence + def.linear-span + def.inner-product ⇒ prop.orthonormal-coordinates

Read off the coefficients by taking inner products one at a time

Write $v=\sum_i c_i e_i$. By linearity in the first argument of the inner product and orthonormality, $\langle v,e_j\rangle=\sum_i c_i\delta_{ij}=c_j$. If $v=0$, all coefficients are zero, proving linear independence. Then expand $\langle v,v\rangle=\sum_j\overline{c_j}\langle v,e_j\rangle=\sum_j|c_j|^2$.

[Chinese original](./imp.orthonormal-coordinates.md)
