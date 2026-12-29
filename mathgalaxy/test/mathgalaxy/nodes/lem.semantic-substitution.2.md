# 代入引理　`lem.semantic-substitution`　·　续页（第 2 页）
[在星图里打开](../#n=lem.semantic-substitution)　·　第 1 页 [nodes/lem.semantic-substitution.md](./lem.semantic-substitution.md)

## 陈述（续）
设 $s$ 是结构 $\mathfrak A$ 中的赋值，$t$ 是项，$x$ 是变元。

**项。** 对每个项 $u$，有 $(u[t/x])^{\mathfrak A}[s]=u^{\mathfrak A}[s[x\mapsto t^{\mathfrak A}[s]]]$。

**公式。** 若 $t$ 在 $\varphi$ 中对 $x$ 可自由代入，则
$$\mathfrak A\models(\varphi[t/x])[s]\iff\mathfrak A\models\varphi[s[x\mapsto t^{\mathfrak A}[s]]].$$

**约束变元改名。** 若变元 $z$ 不出现在 $\psi$ 中，则 $\forall y\,\psi$ 与 $\forall z\,\psi[z/y]$ 在每个结构和赋值下真值相同。在公式内部作这样的改名，也不改变整个公式的真值。因此，先改名再代入所得的 $\varphi[t/x]$ 仍满足上面的等价式。

> 续见 [nodes/lem.semantic-substitution.3.md](./lem.semantic-substitution.3.md)
