# 连续 ⟺ 有界　`thm.linear-continuous-bounded`
线性映射连续 $\iff$ 有界
layer 24 · 定理 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=thm.linear-continuous-bounded)　·　[节点索引](../index.md)

所属主题 · [有界线性算子](./def.bounded-operator.md)

设 $E, F$ 是赋范空间，$u : E \to F$ 线性。则下列**等价**：

1. $u$ 连续；
2. $u$ 在**某一点**连续；
3. $u$ 在 $0$ 连续；
4. $u$ 有界（即存在 $C\ge0$ 使所有 $x\in E$ 都满足 $\|u(x)\| \le C\|x\|$）；
5. $u$ 是 Lipschitz 的。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.linear-continuous-bounded.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.linear-continuous-bounded.5.md)

refs: J. B. Conway, A Course in Functional Analysis, 2nd ed., Ch. III, Proposition 2.1, p. 68（Lipschitz 条件由线性直接得到）

> 说明见 `notes/thm.linear-continuous-bounded.md`

引用：`thm.linear-continuous-bounded`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
