# 左正合性的判据　`prop.left-exact-criterion`
$F$ 左正合 $\iff$ $F$ 加法且保左正合列
layer 18 · 命题 · 加法与阿贝尔范畴 · 同调代数
[在星图里打开](../#n=prop.left-exact-criterion)　·　[节点索引](../index.md)

所属主题 · [正合函子](./def.exact-functor.md)

设 $\mathcal{C}, \mathcal{D}$ 是阿贝尔范畴，$F : \mathcal{C} \to \mathcal{D}$ 是函子。则

$F$ **左正合** $\iff$ $F$ **加法，且把左正合列送到左正合列**

对偶地：$F$ 右正合 $\iff$ $F$ 加法，且把右正合列送到右正合列。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.left-exact-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.left-exact-criterion.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 5.11, p. 103

## 说明
加法性可用`prop.additive-iff-preserves-biproduct`检验。左正合列的首箭头由`def.kernel-cokernel`刻画，故在已有加法性时，只需检查核。

引用：`prop.left-exact-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
