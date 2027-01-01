# 绝对收敛 ⟹ 收敛　`thm.absolute-implies-convergent`
绝对收敛蕴含收敛
layer 30 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.absolute-implies-convergent)　·　[节点索引](../index.md)

设 $(a_n)$ 为实数列或复数列。若 $\sum |a_n|$ 收敛，则 $\sum a_n$ 收敛，且

$$\Bigl| \sum_{n=1}^{\infty} a_n \Bigr| \le \sum_{n=1}^{\infty} |a_n|$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.termwise-L1`](../nodes/thm.termwise-L1.md) L¹ 的逐项积分

- …另有出边，续页见 [第 5 页](./thm.absolute-implies-convergent.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.absolute-implies-convergent.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.15 (real case)

## 说明
实级数的证明用实数的三角不等式与实级数的 Cauchy 准则。复级数可以先检验实部和虚部的绝对收敛。

交错调和级数收敛但不绝对收敛。

引用：`thm.absolute-implies-convergent`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
