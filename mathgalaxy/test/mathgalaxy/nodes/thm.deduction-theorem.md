# 演绎定理　`thm.deduction-theorem`
演绎定理与反证
layer 4 · 定理 · 一阶语言与公式 · 数理逻辑
[在星图里打开](../#n=thm.deduction-theorem)　·　[节点索引](../index.md)

设 $\Gamma$ 是公式集，$\sigma,\theta$ 是公式，$\sigma$ 可以含自由变元。则
$$\Gamma\cup\{\sigma\}\vdash\theta\quad\iff\quad\Gamma\vdash\sigma\to\theta.$$
特别地，$\Gamma\cup\{\sigma\}$ 不一致当且仅当 $\Gamma\vdash\neg\sigma$，$\Gamma\cup\{\neg\sigma\}$ 不一致当且仅当 $\Gamma\vdash\sigma$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.deduction-theorem.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.deduction-theorem.3.md)

refs: Herbert B. Enderton, A Mathematical Introduction to Logic, 2nd ed. (Academic Press, 2001), §2.4, pp.117–119（原书演算不同，本图依赖集版本为自证）

## 说明
推广规则中的自由变元条件在此不可缺少。若允许从假设 $P(x)$ 直接推广到 $\forall x\,P(x)$，这一等价就会给出 $\vdash P(x)\to\forall x\,P(x)$，而该公式并非在每个结构和赋值下成立。

引用：`thm.deduction-theorem`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
