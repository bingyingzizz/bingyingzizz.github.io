# 代入　`def.substitution`　·　续页（第 2 页）
[在星图里打开](../#n=def.substitution)　·　第 1 页 [nodes/def.substitution.md](./def.substitution.md)

## 陈述（续）
设 $t$ 是项，$x$ 是变元。对项 $u$，将其中 $x$ 的每次出现同时换成 $t$，记作 $u[t/x]$。对公式 $\varphi$，将 $x$ 的每个自由出现同时换成 $t$，记作 $\varphi[t/x]$。不替换约束出现。

若 $x$ 在 $\varphi$ 中的每个自由出现，都不在约束 $t$ 中某个变元的量词辖域内，就称 $t$ 在 $\varphi$ 中对 $x$ **可自由代入**。否则，先将冲突的约束变元及其绑定的出现一致改为新变元，再代入。这时结果只确定到约束变元改名。

> 续见 [nodes/def.substitution.3.md](./def.substitution.3.md)
