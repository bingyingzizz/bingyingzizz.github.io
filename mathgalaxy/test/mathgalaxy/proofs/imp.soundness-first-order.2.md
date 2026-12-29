# 对推导的行数归纳，逐条检验公理与规则
`imp.soundness-first-order` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `thm.soundness-first-order` 可靠性定理

对第二条量词公理，设 $\forall x(\psi\to\theta)$ 和 $\psi$ 在 $s$ 下为真，且 $x$ 不在 $\psi$ 中自由出现。任取 $a\in A$，由赋值在自由变元上一致，$\psi$ 在 $s[x\mapsto a]$ 下仍为真，故 $\theta$ 在该赋值下为真。因 $a$ 任意，$\forall x\,\theta$ 在 $s$ 下为真。

公式 $t=t$ 显然为真。若 $u=t$ 在 $s$ 下为真，记两项的共同值为 $b$。由代入引理，$\psi[u/x]$ 和 $\psi[t/x]$ 在 $s$ 下的真值都等于 $\psi$ 在 $s[x\mapsto b]$ 下的真值，故等词替换公理成立。

> 续见 proofs/imp.soundness-first-order.3.md
