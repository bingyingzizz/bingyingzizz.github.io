# 对偶函子　`def.dual-functor`
对偶函子 $(-)^{\ast}$
layer 17 · 定义 · 函子与自然变换 · 范畴论+抽象代数
[在星图里打开](../#n=def.dual-functor)　·　[节点索引](../index.md)

一般概念 · [向量空间的 Hom 函子](./def.linear-hom-functor.md)
相关性质与结果 · [有限维向量空间的对偶等价](./prop.finite-dual-equivalence.md)

向量空间的**对偶函子** $(-)^{\ast}:\mathbf{Vect}_K^{\mathrm{op}}\to\mathbf{Vect}_K$ 在对象上取代数对偶空间，在态射上取对偶映射 $T^{\ast}:W^{\ast}\to V^{\ast}$，其中 $T:V\to W$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.dual-functor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.dual-functor.3.md)

refs: Tom Leinster, Basic Category Theory (Cambridge University Press, 2014), Example 1.2.12, pp. 23–24

## 说明
它是反变 Hom 函子 $\operatorname{Hom}_K(-,K)$。函子性见 `prop.dual-map-laws`。它只取一次对偶，因而反变。与相反函子复合后得到协变的双对偶函子，见 `prop.finite-dual-equivalence`。

引用：`def.dual-functor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
