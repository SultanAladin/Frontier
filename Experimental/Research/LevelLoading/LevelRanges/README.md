# Ranges of the level buffers

`LevelRangeCheck.cpp` compares `LevelRangeLedger` with a map of every element over 400 000 random edits, with buffers that grow.

`g++ -std=c++20 -O2 -I. Experimental/Research/LevelLoading/LevelRanges/LevelRangeCheck.cpp -o LevelRangeCheck && ./LevelRangeCheck`
