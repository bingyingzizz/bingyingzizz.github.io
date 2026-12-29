# 有限维向量空间的对偶等价　`prop.finite-dual-equivalence`　·　续页（第 2 页）
[在星图里打开](../#n=prop.finite-dual-equivalence)　·　第 1 页 [nodes/prop.finite-dual-equivalence.md](./prop.finite-dual-equivalence.md)

## 陈述（续）
设 $K$ 为域。记 $D=(-)^{\ast}:\mathbf{Vect}_K^{\mathrm{op}}\to\mathbf{Vect}_K$ 为对偶函子，$D^{\mathrm{op}}:\mathbf{Vect}_K\to\mathbf{Vect}_K^{\mathrm{op}}$ 为它的相反函子，两者在对象和态射上取相同的值。**双对偶函子**是复合
$$D\circ D^{\mathrm{op}}:\mathbf{Vect}_K\to\mathbf{Vect}_K,\qquad V\mapsto V^{\ast\ast},\qquad T\mapsto T^{\ast\ast}=(T^{\ast})^{\ast}.$$

求值映射 $\eta_V:V\to V^{\ast\ast}$，$\eta_V(v)(\varphi)=\varphi(v)$，构成 $\mathbf{Vect}_K$ 上恒等函子到双对偶函子的自然变换。限制在有限维向量空间组成的满子范畴 $\mathcal V$ 上，它是自然同构。因此代数对偶给出范畴等价 $\mathcal V^{\mathrm{op}}\to\mathcal V$。

> 续见 [nodes/prop.finite-dual-equivalence.3.md](./prop.finite-dual-equivalence.3.md)
