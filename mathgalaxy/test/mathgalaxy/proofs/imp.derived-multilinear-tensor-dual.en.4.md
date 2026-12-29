# imp.derived-multilinear-tensor-dual · implication · draft translation

**Naturality.** Given a linear map $T:U\to V$, start from $T$ and recursively send $(w,u)$ to $T^{\otimes(n-1)}(w)\otimes T(u)$. This is bilinear, so it induces a linear map $T^{\otimes n}$. It applies $T$ to each factor of every pure tensor. Pure tensors span the tensor power (expand successively into linear combinations of basis tensors), so the construction preserves identities and composition. For any linear functional $\lambda$,

$$(\lambda\circ T^{\otimes n})(u_1\otimes\cdots\otimes u_n)=\lambda(Tu_1\otimes\cdots\otimes Tu_n).$$

Thus pulling back before restriction agrees with restricting first and then pulling back in every argument, proving naturality.

> continued in proofs/imp.derived-multilinear-tensor-dual.en.5.md
