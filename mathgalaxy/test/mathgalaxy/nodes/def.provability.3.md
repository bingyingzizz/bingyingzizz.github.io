# 可证明性　`def.provability`　·　续页（第 3 页）
[在星图里打开](../#n=def.provability)　·　第 1 页 [nodes/def.provability.md](./def.provability.md)　·　上一页 [nodes/def.provability.2.md](./def.provability.2.md)

## 陈述（续）
**逻辑公理**包括一切命题重言式的代入实例、以下量词公理和等词公理。命题重言式的代入实例，是把重言式中的命题变元一致换成一阶公式所得的公式。
- $\forall x\,\psi\to\psi[t/x]$。
- $\forall x(\psi\to\theta)\to(\psi\to\forall x\,\theta)$，其中 $x$ 不在 $\psi$ 中自由出现。
- $t=t$，以及 $s=t\to(\psi[s/x]\to\psi[t/x])$。

推导的每一行都记录它依赖的前提。逻辑公理不依赖前提，引用 $\gamma\in\Gamma$ 时只依赖 $\gamma$。其余各行由以下两条规则产生。

1. **分离规则**　由 $\psi$ 和 $\psi\to\theta$ 推出 $\theta$，合并两行所依赖的前提。
2. **推广规则**　由 $\psi$ 推出 $\forall x\,\psi$，条件是 $x$ 不在该行依赖的任何前提中自由出现。依赖的前提保持不变。

> 续见 [nodes/def.provability.4.md](./def.provability.4.md)
