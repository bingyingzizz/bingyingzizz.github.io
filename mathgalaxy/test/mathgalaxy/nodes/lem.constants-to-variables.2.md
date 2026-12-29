# 新常元换为变元　`lem.constants-to-variables`　·　续页（第 2 页）
[在星图里打开](../#n=lem.constants-to-variables)　·　第 1 页 [nodes/lem.constants-to-variables.md](./lem.constants-to-variables.md)

## 陈述（续）
设 $C$ 是一组不属于语言 $\mathcal L$ 的新常元，$\mathcal L\cup C$ 是加入它们所得的语言。设 $V$ 是变元的集合，$x\mapsto c_x$ 是从 $V$ 到 $C$ 的单射。对 $\mathcal L$ 的公式 $\varphi$，以 $\varphi^c$ 记把每个 $x\in V$ 的自由出现换成 $c_x$ 的结果。对 $\mathcal L$ 的公式集 $\Gamma$，令 $\Gamma^c=\{\gamma^c:\gamma\in\Gamma\}$。若
$$\Gamma^c\vdash_{\mathcal L\cup C}\varphi^c,$$
则 $\Gamma\vdash_{\mathcal L}\varphi$。由此有以下两条结论。
1. 若 $\Gamma$ 在 $\mathcal L$ 中一致，则 $\Gamma^c$ 在 $\mathcal L\cup C$ 中一致。取 $V=\emptyset$，可知只加入新常元不会破坏一致性。
2. 若 $x$ 不在 $\Gamma$ 的任何公式中自由出现，$c\in C$，且 $\Gamma\vdash_{\mathcal L\cup C}\varphi[c/x]$，则 $\Gamma\vdash_{\mathcal L}\forall x\,\varphi$。

> 续见 [nodes/lem.constants-to-variables.3.md](./lem.constants-to-variables.3.md)
