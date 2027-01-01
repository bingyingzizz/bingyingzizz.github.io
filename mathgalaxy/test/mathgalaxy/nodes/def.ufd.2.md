# 唯一分解整环　`def.ufd`　·　续页（第 2 页）
[在星图里打开](../#n=def.ufd)　·　第 1 页 [nodes/def.ufd.md](./def.ufd.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
An integral domain $A$ is called a **unique factorization domain** (UFD) if

1. **Existence:** every nonzero nonunit $a$ is a finite product of irreducible elements;
2. **Uniqueness:** any two such factorizations differ only in order and association (the factors can be paired as associates).
Existence and uniqueness must be checked separately. The ascending chain condition on principal ideals ensures existence; see `prop.accp-factorization`. Once existence is established, use `prop.ufd-prime-criterion` to check uniqueness.

> 续见 [nodes/def.ufd.3.md](./def.ufd.3.md)
