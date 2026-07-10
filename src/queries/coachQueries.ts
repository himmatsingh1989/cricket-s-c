import { useMutation, useQuery } from '@tanstack/react-query';
import { repository } from '../data/repository';
import { queryKeys } from './keys';

export function useSquad() {
  return useQuery({ queryKey: queryKeys.squad(), queryFn: () => repository.getSquad() });
}

export function usePlannerWeek() {
  return useQuery({ queryKey: queryKeys.plannerWeek(), queryFn: () => repository.getPlannerWeek() });
}

export function useSendMessage() {
  return useMutation({
    mutationFn: ({ athleteId, text }: { athleteId: string; text: string }) => repository.sendMessage(athleteId, text),
  });
}
