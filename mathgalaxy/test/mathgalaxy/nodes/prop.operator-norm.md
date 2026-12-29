# 算子范数与最小有界常数　`prop.operator-norm`
算子范数与最小有界常数
layer 24 · 命题 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=prop.operator-norm)　·　[节点索引](../index.md)

所属主题 · [有界线性算子](./def.bounded-operator.md)

在赋范空间 $E,F$ 之间，算子范数使 $B(E,F)$ 成为赋范空间。它是使 $\|ux\|\le C\|x\|$ 对所有 $x\in E$ 成立的最小非负常数 $C$。若 $E\ne\{0\}$，则
$$\|u\|=\sup_{\|x\|=1}\|ux\|=\sup_{x\ne0}\frac{\|ux\|}{\|x\|}.$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.frechet-calculus`](../nodes/prop.frechet-calculus.md) Fréchet 导数的基本性质

- …另有出边，续页见 [第 4 页](./prop.operator-norm.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.operator-norm.2.md)

refs: J. B. Conway, A Course in Functional Analysis, 2nd ed., Ch. III, Proposition 2.1 and the norm formulas that follow, p. 68（单位球面公式要求定义域非零）

引用：`prop.operator-norm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
