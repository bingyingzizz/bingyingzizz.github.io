# de Rham 上同调　`def.de-rham-complex`　·　续页（第 2 页）
[在星图里打开](../#n=def.de-rham-complex)　·　第 1 页 [nodes/def.de-rham-complex.md](./def.de-rham-complex.md)

## 陈述（续）
由 `prop.exterior-derivative-manifold`，外微分满足 $\mathrm d^2=0$，因此恰当形式都是闭形式，以下构造的是实向量空间的上链复形与上同调。

设 $M$ 是光滑流形，$\Omega^{k}(M)$ 是 $k$-形式的空间。`def.exterior-derivative-manifold` 给出 **de Rham 复形**

$$0 \longrightarrow \Omega^{0}(M) \xrightarrow{\ \mathrm{d}\ } \Omega^{1}(M) \xrightarrow{\ \mathrm{d}\ } \Omega^{2}(M) \xrightarrow{\ \mathrm{d}\ } \cdots$$

由 $\mathrm{d}^{2} = 0$ 得 $\operatorname{im}\mathrm{d} \subseteq \ker\mathrm{d}$。记**闭形式**与**恰当形式**的空间为

$$Z^{k}(M) := \ker\bigl(\mathrm{d} : \Omega^{k}(M) \to \Omega^{k+1}(M)\bigr),$$

> 续见 [nodes/def.de-rham-complex.3.md](./def.de-rham-complex.3.md)
