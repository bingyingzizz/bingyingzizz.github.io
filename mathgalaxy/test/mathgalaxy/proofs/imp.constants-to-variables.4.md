# 先避开重名变元，再把整个推导中的常元换回
`imp.constants-to-variables` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.substitution` 代入 → `lem.constants-to-variables` 新常元换为变元

逐类核对公理。重言式实例仍是同一重言式的实例。第一条量词公理变为 $\forall y\,\psi^*\to\psi^*[t^*/y]$。对第二条量词公理，$y$ 不在 $\psi$ 中自由出现，也就不在 $\psi^*$ 中自由出现，条件保持。两条等词公理变为 $t^*=t^*$ 和 $s^*=t^*\to(\psi^*[s^*/y]\to\psi^*[t^*/y])$。分离规则仍适用，仅差约束变元改名的两个公式替换后仍仅差约束变元改名。推广规则所用的变元 $y$ 在 $d'$ 中出现，与每个换入的变元不同，所以 $y$ 原来不在某个前提中自由出现，替换后也不在该前提中自由出现。于是得到一个 $\mathcal L$ 中的推导。

> 续见 proofs/imp.constants-to-variables.5.md
