# 闭筛与筛的闭包　`def.closed-sieve`
Grothendieck 拓扑中的闭筛与闭包
layer 12 · 定义 · 层与拓扑 · 范畴论
[在星图里打开](../#n=def.closed-sieve)　·　[节点索引](../index.md)

一般概念 · [筛](./def.sieve.md)
所属主题 · [筛](./def.sieve.md)

设 $(\mathcal C,J)$ 是小景。称对象 $U$ 上的筛 $S$ 为 **$J$-闭筛**，如果对任意箭头 $f:V\to U$，$f^*S\in J(V)$ 蕴含 $f\in S$。称 $\overline S=\{f:V\to U\mid f^*S\in J(V)\}$ 为 $S$ 的闭包。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.closed-sieve.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.closed-sieve.3.md)

refs: O. Caramello, Topos Theory, Lectures 7–14: Sheaves on a site, slide “The subobject classifier in Sh(C,J)”, PDF p. 34, https://www.oliviacaramello.com/Teaching/Lectures7_to_14.pdf#page=34（闭筛、分类映射；粘合论证自证）

## 说明
闭性是相对于所选 Grothendieck 拓扑定义的，不是箭头集上的点集拓扑闭性。闭包为闭筛且与拉回相容，这在 `imp.topos-subobject-classifier` 的闭包段中验证。

引用：`def.closed-sieve`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
