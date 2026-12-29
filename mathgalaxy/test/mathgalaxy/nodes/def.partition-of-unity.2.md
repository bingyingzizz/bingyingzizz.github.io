# 单位分解　`def.partition-of-unity`　·　续页（第 2 页）
[在星图里打开](../#n=def.partition-of-unity)　·　第 1 页 [nodes/def.partition-of-unity.md](./def.partition-of-unity.md)

## 陈述（续）
设 $\mathcal{U} = \{ U_{i} \}_{i \in I}$ 是 $X$ 的开覆盖。一族连续函数 $\rho_{i} : X \to [0, 1]$（$i \in I$）叫**从属于 $\mathcal{U}$ 的单位分解**，如果
1. **支撑在成员里**：$\operatorname{supp} \rho_{i} := \overline{\{\, x : \rho_{i}(x) \ne 0 \,\}} \subseteq U_{i}$；
2. **支撑族局部有限**：$\{\, \operatorname{supp} \rho_{i} \,\}_{i \in I}$ 是局部有限的族；
3. **和恒为 1**：$\sum_{i \in I} \rho_{i}(x) = 1$ 对每个 $x \in X$ 成立。

条件 2 保证条件 3 中的和在每一点附近都只有有限多个非零项。

> 续见 [nodes/def.partition-of-unity.3.md](./def.partition-of-unity.3.md)
