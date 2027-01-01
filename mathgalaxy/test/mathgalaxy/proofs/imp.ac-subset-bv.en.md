# imp.ac-subset-bv · implication · reviewed translation

def.ac-function + def.bounded-variation ⇒ lem.ac-subset-bv

Inserting the endpoints of short intervals and controlling variation piece by piece

If $a=b$, the interval variation is zero. Otherwise take $\varepsilon=1$ and its corresponding $\delta>0$, and divide $[a,b]$ into $N$ subintervals of length less than $\delta$. Insert these subdivision endpoints into an arbitrary partition. By the triangle inequality the variation sum cannot decrease. Within each subinterval, the refined open intervals are pairwise disjoint and their total length is less than $\delta$, so the sum of absolute increments is less than $1$. Hence the initial variation sum is at most $N$. Taking the supremum gives the result.

[Chinese original](./imp.ac-subset-bv.md)
