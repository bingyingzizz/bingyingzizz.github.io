# 公式的结构归纳　`prop.formula-induction`
项与公式的结构归纳
layer 7 · 命题 · 一阶语言与公式 · 数理逻辑
[在星图里打开](../#n=prop.formula-induction)　·　[节点索引](../index.md)

**项的归纳。** 若性质 $P$ 对每个变元和常元成立，且对每个 $n$ 元函数符号 $f$，由 $t_1,\ldots,t_n$ 都有 $P$ 能推出 $f(t_1,\ldots,t_n)$ 有 $P$，则每个项都有 $P$。当 $n=0$ 时，这一条件就是 $f()$ 有 $P$。

**公式的归纳。** 若性质 $P$ 对每个原子公式成立，且由 $\varphi$ 和 $\psi$ 都有 $P$ 能推出 $\neg\varphi$、$(\varphi\wedge\psi)$ 以及每个 $\forall x\,\varphi$ 都有 $P$，则每个一阶公式都有 $P$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.formula-induction.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.formula-induction.3.md)

refs: Herbert B. Enderton, A Mathematical Introduction to Logic, 2nd ed. (Academic Press, 2001), §1.4, pp.37–38; §2.1, pp.74–76

引用：`prop.formula-induction`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
