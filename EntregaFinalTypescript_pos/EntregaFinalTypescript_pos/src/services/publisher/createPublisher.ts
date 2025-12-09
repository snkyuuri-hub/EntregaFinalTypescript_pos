import PublisherValidPayloadInterface from "../../model/publishers/Interface/PublisherValidPayloadInterface";
import PublisherModelInterface from "../../model/publishers/Interface/PublisherModelInterface";
import publisherRepository from "../../model/publishers/publisherRepository";

const validPayload = (body: PublisherValidPayloadInterface): boolean => {
  return !!(body.name && body.country);
};

const create = async (
  publisher: Partial<PublisherModelInterface>
): Promise<PublisherModelInterface | null> => {
  try {
    if (!validPayload(publisher as PublisherValidPayloadInterface)) {
      throw new Error("Payload inválido: nome e país são obrigatórios");
    }

    const newPublisher = await publisherRepository.create({
      name: publisher.name!,
      country: publisher.country!,
      reference: publisher.reference ?? Date.now().toString(), 
    });

    return newPublisher;
  } catch (error) {
    console.error("Erro ao criar publisher:", error);
    return null;
  }
};

export default {
  create,
  validPayload,
};