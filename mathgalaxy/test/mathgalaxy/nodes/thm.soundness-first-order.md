# 可靠性定理　`thm.soundness-first-order`
一阶逻辑可靠性定理：$\Gamma \vdash \varphi \implies \Gamma \vDash \varphi$
layer 10 · 定理 · 一阶语言与公式 · 数理逻辑
[在星图里打开](../#n=thm.soundness-first-order)　·　[节点索引](../index.md)

对带等号的一阶语言中的任意公式集 $\Gamma$ 和公式 $\varphi$，若 $\Gamma\vdash\varphi$，则 $\Gamma\models\varphi$。因此，可满足的公式集一致。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.soundness-first-order.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.soundness-first-order.4.md)

refs: Herbert B. Enderton, A Mathematical Introduction to Logic, 2nd ed. (Academic Press, 2001), §2.5, Soundness Theorem, pp.131–135（原书演算不同，本图显式推广规则为自证）

## 说明
要说明 $\varphi$ 不能从 $\Gamma$ 推出，只需找到一个结构和一个赋值，使 $\Gamma$ 的公式全部成立而 $\varphi$ 不成立。反方向的完备性见 `thm.completeness-first-order`。

引用：`thm.soundness-first-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
