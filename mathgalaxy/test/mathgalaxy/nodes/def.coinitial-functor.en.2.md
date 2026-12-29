# Coinitial functor　`def.coinitial-functor`
English entry · root `../`
[in graph](../#n=def.coinitial-functor)　·　[Chinese page (authoritative)](./def.coinitial-functor.md)

The functor $F$ is **coinitial** (also called **initial**) if for every $i\in I$, the category $F\downarrow i$ is nonempty and connected. Equivalently, the functor $F^{\mathrm{op}}:J^{\mathrm{op}}\to I^{\mathrm{op}}$ between the opposite categories is cofinal.

## Notes · **draft**
The two formulations are equivalent, since $i\downarrow F^{\mathrm{op}}$ is precisely the opposite category of $F\downarrow i$, and reversing all arrows affects neither nonemptiness nor connectedness.

Cofinal functors change the indexing of colimits; coinitial functors change the indexing of limits, see `thm.coinitial-limit`.

> continued in nodes/def.coinitial-functor.en.3.md
