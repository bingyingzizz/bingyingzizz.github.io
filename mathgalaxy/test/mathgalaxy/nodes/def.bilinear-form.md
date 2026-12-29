# 双线性型　`def.bilinear-form`
双线性型：取值于标量域的双线性映射
layer 10 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.bilinear-form)　·　[节点索引](../index.md)

一般概念 · [双线性映射](./def.bilinear-map.md)

设 $V,W$ 为域 $K$ 上的向量空间。映射 $B:V\times W\to K$ 称为**双线性型**，若固定任一变元后，对另一变元是 $K$-线性的，即
$B(v+cv',w)=B(v,w)+cB(v',w),\qquad B(v,w+cw')=B(v,w)+cB(v,w')$
对任意输入及 $c\in K$ 成立。这是一般双线性映射取 $R=K$、值域为 $K$ 的情形。若 $V=W$，通常称 $V$ 上的双线性型；全体记 $\operatorname{Bil}(V,W;K)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.bilinear-form.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.bilinear-form.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 9.77 (real and complex cases)；Lang, Algebra, Ch. XVI；Roman, Advanced Linear Algebra, Ch. 14

> 说明见 `notes/def.bilinear-form.md`

引用：`def.bilinear-form`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
